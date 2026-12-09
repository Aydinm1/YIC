create schema if not exists private;
revoke all on schema private from public;

create table public.events (
 id uuid primary key default gen_random_uuid(), name text not null, timezone text not null default 'America/Los_Angeles',
 submissions_open boolean not null default false, submission_deadline timestamptz,
 judging_open boolean not null default false, scoring_locked boolean not null default true,
 rubric_confirmed boolean not null default false, materials_verified boolean not null default false,
 support_owner text not null default '', current_checkpoint integer not null default 1 check(current_checkpoint between 1 and 5),
 feedback_released boolean not null default false, rubric_version text not null default '2026-v1', rubric_started_at timestamptz,
 check(not submissions_open or submission_deadline is not null)
);
create table public.teams (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events, name text not null check(length(trim(name)) between 1 and 120),
 presentation_order integer not null default 0, unique(event_id,name), unique(id,event_id)
);
create table public.roster (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events,
 email text not null check(email=lower(trim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 name text not null check(length(trim(name))>0), roles text[] not null check(cardinality(roles)>0 and roles <@ array['student','advisor','judge','organizer']),
 active boolean not null default true, unique(event_id,email)
);
create table public.memberships (
 event_id uuid not null references public.events, email text not null, team_id uuid not null,
 primary key(event_id,email), foreign key(event_id,email) references public.roster(event_id,email),
 foreign key(team_id,event_id) references public.teams(id,event_id)
);
create table public.checkpoints (
 event_id uuid not null references public.events, number integer not null check(number between 1 and 5), title text not null, requirements text[] not null,
 primary key(event_id,number)
);
create table public.criteria (
 event_id uuid not null references public.events, key text not null, title text not null, elements text[] not null, levels text[] not null, guidance text not null default '', position integer not null,
 primary key(event_id,key)
);
create table public.advisor_assignments (
 event_id uuid not null references public.events, team_id uuid not null, checkpoint integer not null, advisor_email text not null,
 primary key(team_id,checkpoint), foreign key(team_id,event_id) references public.teams(id,event_id),
 foreign key(event_id,checkpoint) references public.checkpoints, foreign key(event_id,advisor_email) references public.roster(event_id,email)
);
create table public.artifacts (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events, team_id uuid not null, path text not null unique,
 name text not null, size integer not null check(size between 1 and 20971520), registered boolean not null default false,
 created_by uuid not null references auth.users, created_at timestamptz not null default now(), foreign key(team_id,event_id) references public.teams(id,event_id)
);
create table public.projects (
 team_id uuid primary key references public.teams, event_id uuid not null references public.events, content jsonb not null default '{"title":"","description":"","demo_url":"","presentation_url":"","artifact_id":null}',
 version integer not null default 0, updated_at timestamptz not null default now(), updated_by text,
 foreign key(team_id,event_id) references public.teams(id,event_id)
);
create table public.submissions (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events, team_id uuid not null, number integer not null,
 content jsonb not null, submitted_at timestamptz not null default now(), submitted_by text not null,
 correction_reason text, unique(team_id,number), foreign key(team_id,event_id) references public.teams(id,event_id)
);
create table public.checkpoint_assessments (
 event_id uuid not null references public.events, team_id uuid not null, checkpoint integer not null,
 score integer not null check(score between 0 and 2), observation text not null check(length(trim(observation))>0),
 scorer_email text not null, entered_by text not null, source text not null check(source in ('online','paper','csv')), rubric_version text not null,
 version integer not null default 1, updated_at timestamptz not null default now(), primary key(team_id,checkpoint),
 foreign key(team_id,event_id) references public.teams(id,event_id), foreign key(event_id,checkpoint) references public.checkpoints,
 foreign key(event_id,scorer_email) references public.roster(event_id,email)
);
create table public.judge_reviews (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events, team_id uuid not null,
 judge_email text not null, submission_id uuid not null references public.submissions,
 scores jsonb not null default '{}', evidence jsonb not null default '{}', private_notes text not null default '',
 status text not null default 'draft' check(status in ('draft','complete')), rubric_version text not null,
 version integer not null default 1, updated_at timestamptz not null default now(), entered_by text not null, source text not null check(source in ('online','paper','csv')),
 unique(team_id,judge_email), foreign key(team_id,event_id) references public.teams(id,event_id), foreign key(event_id,judge_email) references public.roster(event_id,email)
);
create table public.review_feedback (
 review_id uuid primary key references public.judge_reviews, event_id uuid not null references public.events, team_id uuid not null references public.teams,
 body text not null default ''
);
create table public.audit_log (
 id bigint generated always as identity primary key, event_id uuid not null references public.events, actor text not null, action text not null,
 target text not null, before_value jsonb, after_value jsonb, reason text, created_at timestamptz not null default now()
);
create table public.award_decisions (
 event_id uuid not null references public.events, award text not null, team_id uuid not null, rationale text not null check(length(trim(rationale))>0),
 decided_by text not null, decided_at timestamptz not null default now(), primary key(event_id,award), foreign key(team_id,event_id) references public.teams(id,event_id)
);
create table public.public_projects (
 id uuid primary key default gen_random_uuid(), event_id uuid not null references public.events, title text not null, description text not null, demo_url text, presentation_url text,
 published boolean not null default false
);

-- Identity comes from verified Google identities, never from editable profile metadata.
create function private.email() returns text language sql stable security definer set search_path='' as $$
 select lower(u.email) from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null
 and exists(select 1 from auth.identities i where i.user_id=u.id and i.provider='google')
$$;
create function private.has_role(e uuid,r text) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.roster where event_id=e and email=private.email() and active and r=any(roles))
$$;
create function private.member(e uuid,t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select private.has_role(e,'student') and exists(select 1 from public.memberships where event_id=e and team_id=t and email=private.email())
$$;
create function private.assigned(e uuid,t uuid,c integer default null) returns boolean language sql stable security definer set search_path='' as $$
 select private.has_role(e,'advisor') and exists(select 1 from public.advisor_assignments where event_id=e and team_id=t and advisor_email=private.email() and (c is null or checkpoint=c))
$$;
create function private.eligible(e uuid,t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select private.has_role(e,'judge') and exists(select 1 from public.events where id=e and judging_open) and exists(select 1 from public.submissions where event_id=e and team_id=t)
$$;
create function private.audit(e uuid,a text,t text,b jsonb,n jsonb,reason text default null) returns void language sql security definer set search_path='' as $$
 insert into public.audit_log(event_id,actor,action,target,before_value,after_value,reason) values(e,private.email(),a,t,b,n,reason)
$$;

-- All direct writes are denied. Authenticated RPCs validate every change atomically.
do $$ declare t text; begin
 foreach t in array array['events','teams','roster','memberships','checkpoints','criteria','advisor_assignments','artifacts','projects','submissions','checkpoint_assessments','judge_reviews','review_feedback','audit_log','award_decisions','public_projects'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant select on public.%I to authenticated',t);
  execute format('create policy organizer_read on public.%I for select to authenticated using (private.has_role(%s,''organizer''))',t,case when t='events' then 'id' else 'event_id' end);
 end loop;
end $$;
grant usage on schema private to authenticated;
grant execute on function private.email(), private.has_role(uuid,text), private.member(uuid,uuid),private.assigned(uuid,uuid,integer),private.eligible(uuid,uuid) to authenticated;
create policy event_read on public.events for select to authenticated using(exists(select 1 from public.roster where event_id=id and email=private.email() and active));
create policy roster_self on public.roster for select to authenticated using(email=private.email() and active);
create policy member_self on public.memberships for select to authenticated using(email=private.email());
create policy team_read on public.teams for select to authenticated using(private.member(event_id,id) or private.assigned(event_id,id) or private.eligible(event_id,id));
create policy project_read on public.projects for select to authenticated using(private.member(event_id,team_id));
create policy submission_read on public.submissions for select to authenticated using(private.member(event_id,team_id) or private.eligible(event_id,team_id) or private.assigned(event_id,team_id));
create policy checkpoint_read on public.checkpoints for select to authenticated using(private.has_role(event_id,'advisor') or private.has_role(event_id,'student'));
create policy criterion_read on public.criteria for select to authenticated using(private.has_role(event_id,'judge'));
create policy assignment_read on public.advisor_assignments for select to authenticated using(private.assigned(event_id,team_id,checkpoint));
create policy assessment_read on public.checkpoint_assessments for select to authenticated using(private.assigned(event_id,team_id,checkpoint));
create policy review_read on public.judge_reviews for select to authenticated using(private.has_role(event_id,'judge') and judge_email=private.email());
create policy feedback_read on public.review_feedback for select to authenticated using(
 (private.has_role(event_id,'judge') and exists(select 1 from public.judge_reviews r where r.id=review_id and r.judge_email=private.email())) or
 (private.member(event_id,team_id) and exists(select 1 from public.events e where e.id=event_id and e.feedback_released) and exists(select 1 from public.judge_reviews r where r.id=review_id and r.status='complete')));
create policy artifact_read on public.artifacts for select to authenticated using(private.member(event_id,team_id) or
 ((private.eligible(event_id,team_id) or private.assigned(event_id,team_id)) and exists(select 1 from public.submissions s where s.team_id=artifacts.team_id and s.content->>'artifact_id'=artifacts.id::text)));
grant select on public.public_projects to anon;
create policy published_read on public.public_projects for select using(published);

create function private.validate_content(c jsonb,complete boolean) returns void language plpgsql set search_path='' as $$
begin
 if jsonb_typeof(c)<>'object' or length(coalesce(c->>'title',''))>120 or length(coalesce(c->>'description',''))>1500 then raise exception 'Title or description exceeds its limit'; end if;
 if complete and (length(trim(coalesce(c->>'title','')))=0 or length(trim(coalesce(c->>'description','')))=0 or (coalesce(c->>'presentation_url','')='' and nullif(c->>'artifact_id','') is null)) then raise exception 'Add a project name, description and presentation'; end if;
 if coalesce(c->>'presentation_url','')<>'' and nullif(c->>'artifact_id','') is not null then raise exception 'Choose a presentation link or a PDF, not both'; end if;
 if coalesce(c->>'demo_url','')<>'' and (c->>'demo_url' !~ '^https://[^[:space:]/]+[^[:space:]]*$') then raise exception 'Demo link must be an HTTPS URL'; end if;
 if coalesce(c->>'presentation_url','')<>'' and (c->>'presentation_url' !~ '^https://[^[:space:]/]+[^[:space:]]*$') then raise exception 'Presentation link must be an HTTPS URL'; end if;
end $$;

create function public.save_project(p_event uuid,p_team uuid,p_version integer,p_content jsonb,p_submit boolean default false,p_reason text default null,p_acknowledge boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare e public.events; old public.projects; saved public.projects; snapshot public.submissions; admin boolean; clean jsonb; a uuid;
begin
 select * into strict e from public.events where id=p_event for update;
 admin:=private.has_role(p_event,'organizer') and (not private.member(p_event,p_team) or p_reason is not null);
 if not(admin or private.member(p_event,p_team)) then raise exception 'Team access required' using errcode='42501'; end if;
 if not exists(select 1 from public.teams where id=p_team and event_id=p_event) then raise exception 'Unknown team'; end if;
 if admin and length(trim(coalesce(p_reason,'')))=0 then raise exception 'Explain this correction'; end if;
 if admin and e.judging_open and not coalesce(p_acknowledge,false) then raise exception 'Acknowledge that judges may have reviewed an earlier version'; end if;
 if not admin and e.submission_deadline is not null and clock_timestamp()>=e.submission_deadline then raise exception 'Submissions are locked'; end if;
 if p_submit and not admin and (not e.submissions_open or e.submission_deadline is null) then raise exception 'Submissions have not opened'; end if;
 clean:=jsonb_build_object('title',coalesce(p_content->>'title',''),'description',coalesce(p_content->>'description',''),'demo_url',coalesce(p_content->>'demo_url',''),'presentation_url',coalesce(p_content->>'presentation_url',''),'artifact_id',nullif(p_content->>'artifact_id',''));
 perform private.validate_content(clean,p_submit);
 a:=nullif(clean->>'artifact_id','')::uuid;
 if a is not null and not exists(select 1 from public.artifacts where id=a and team_id=p_team and event_id=p_event and registered) then raise exception 'Upload the PDF successfully before saving'; end if;
 insert into public.projects(team_id,event_id) values(p_team,p_event) on conflict do nothing;
 select * into strict old from public.projects where team_id=p_team for update;
 if old.version is distinct from p_version then raise exception 'Another teammate saved changes. Reload the latest version before saving yours.' using errcode='40001'; end if;
 update public.projects set content=clean,version=version+1,updated_at=now(),updated_by=private.email() where team_id=p_team returning * into saved;
 if p_submit then
  insert into public.submissions(event_id,team_id,number,content,submitted_by,correction_reason)
  select p_event,p_team,coalesce(max(number),0)+1,clean,private.email(),p_reason from public.submissions where team_id=p_team returning * into snapshot;
 end if;
 perform private.audit(p_event,case when p_submit then 'submit_project' else 'save_project' end,p_team::text,to_jsonb(old),to_jsonb(saved),p_reason);
 return jsonb_build_object('project',to_jsonb(saved),'submission',to_jsonb(snapshot));
end $$;

create function public.prepare_artifact(p_event uuid,p_team uuid,p_name text,p_size integer) returns jsonb language plpgsql security definer set search_path='' as $$
declare e public.events; a public.artifacts;
begin
 select * into strict e from public.events where id=p_event for update;
 if not(private.member(p_event,p_team) or private.has_role(p_event,'organizer')) then raise exception 'Team access required' using errcode='42501'; end if;
 if not private.has_role(p_event,'organizer') and e.submission_deadline is not null and clock_timestamp()>=e.submission_deadline then raise exception 'Submissions are locked'; end if;
 if p_name !~* '\.pdf$' or p_size not between 1 and 20971520 then raise exception 'Choose a PDF of at most 20 MB'; end if;
 insert into public.artifacts(event_id,team_id,path,name,size,created_by) values(p_event,p_team,p_event::text||'/'||p_team::text||'/'||gen_random_uuid()::text||'.pdf',p_name,p_size,auth.uid()) returning * into a;
 return to_jsonb(a);
end $$;
create function public.register_artifact(p_id uuid) returns void language plpgsql security definer set search_path='' as $$
declare a public.artifacts; e public.events;
begin
 select * into strict a from public.artifacts where id=p_id;
 select * into strict e from public.events where id=a.event_id for update;
 if not(private.member(a.event_id,a.team_id) or private.has_role(a.event_id,'organizer')) or a.created_by<>auth.uid() then raise exception 'Upload access denied' using errcode='42501'; end if;
 if not private.has_role(a.event_id,'organizer') and e.submission_deadline is not null and clock_timestamp()>=e.submission_deadline then raise exception 'Upload finished after the deadline'; end if;
 if not exists(select 1 from storage.objects where bucket_id='presentations' and name=a.path and (metadata->>'size')::bigint=a.size and metadata->>'mimetype'='application/pdf') then raise exception 'The PDF upload is incomplete'; end if;
 update public.artifacts set registered=true where id=p_id;
end $$;

create function public.save_checkpoint(p_event uuid,p_team uuid,p_checkpoint integer,p_score integer,p_observation text,p_version integer default 0,p_scorer text default null,p_source text default 'online') returns jsonb language plpgsql security definer set search_path='' as $$
declare e public.events; old public.checkpoint_assessments; saved public.checkpoint_assessments; scorer text; admin boolean;
begin
 select * into strict e from public.events where id=p_event for update;
 admin:=private.has_role(p_event,'organizer');
 if not(admin or private.assigned(p_event,p_team,p_checkpoint)) then raise exception 'This checkpoint is not assigned to you' using errcode='42501'; end if;
 if e.scoring_locked or not e.rubric_confirmed then raise exception 'Scoring is closed'; end if;
 if p_score is null or p_score not between 0 and 2 or length(trim(coalesce(p_observation,'')))=0 then raise exception 'Choose 0, 1 or 2 and add an observation'; end if;
 scorer:=case when admin then coalesce(p_scorer,private.email()) else private.email() end;
 if not exists(select 1 from public.roster where event_id=p_event and email=scorer and active and 'advisor'=any(roles)) then raise exception 'Choose an active advisor as the original scorer'; end if;
 select * into old from public.checkpoint_assessments where team_id=p_team and checkpoint=p_checkpoint;
 if coalesce(old.version,0) is distinct from p_version then raise exception 'This score changed. Reload before saving.' using errcode='40001'; end if;
 insert into public.checkpoint_assessments(event_id,team_id,checkpoint,score,observation,scorer_email,entered_by,source,rubric_version)
 values(p_event,p_team,p_checkpoint,p_score,p_observation,scorer,private.email(),case when admin then p_source else 'online' end,e.rubric_version)
 on conflict(team_id,checkpoint) do update set score=excluded.score,observation=excluded.observation,scorer_email=excluded.scorer_email,entered_by=excluded.entered_by,source=excluded.source,version=checkpoint_assessments.version+1,updated_at=now() returning * into saved;
 update public.events set rubric_started_at=coalesce(rubric_started_at,now()) where id=p_event;
 perform private.audit(p_event,'save_checkpoint',p_team::text||':'||p_checkpoint,to_jsonb(old),to_jsonb(saved)); return to_jsonb(saved);
end $$;

create function public.save_review(p_event uuid,p_team uuid,p_version integer,p_scores jsonb,p_evidence jsonb,p_notes text,p_feedback text,p_complete boolean default false,p_judge text default null,p_source text default 'online') returns jsonb language plpgsql security definer set search_path='' as $$
declare e public.events; old public.judge_reviews; saved public.judge_reviews; judge text; sid uuid; k text; v jsonb; admin boolean;
begin
 select * into strict e from public.events where id=p_event for update;
 admin:=private.has_role(p_event,'organizer');judge:=case when admin then coalesce(p_judge,private.email()) else private.email() end;
 if not(admin or private.has_role(p_event,'judge')) then raise exception 'Judge access required' using errcode='42501'; end if;
 if not exists(select 1 from public.roster where event_id=p_event and email=judge and active and 'judge'=any(roles)) then raise exception 'Choose an active judge'; end if;
 if not e.judging_open or e.scoring_locked or not e.rubric_confirmed then raise exception 'Judging is closed'; end if;
 select id into sid from public.submissions where team_id=p_team and event_id=p_event order by number desc limit 1;
 if sid is null then raise exception 'This team has not submitted a project'; end if;
 if jsonb_typeof(p_scores)<>'object' or jsonb_typeof(p_evidence)<>'object' then raise exception 'Invalid review'; end if;
 for k,v in select * from jsonb_each(p_scores) loop
  if not exists(select 1 from public.criteria where event_id=p_event and key=k) or jsonb_typeof(v)<>'number' or v::text !~ '^[1-4]$' then raise exception 'Each score must be a whole number from 1 to 4'; end if;
 end loop;
 if p_complete then
  for k in select key from public.criteria where event_id=p_event loop
   if not p_scores ? k then raise exception 'Score every criterion before completing'; end if;
   if (p_scores->>k)::integer in (1,4) and length(trim(coalesce(p_evidence->>k,'')))=0 then raise exception 'Add evidence for each score of 1 or 4'; end if;
  end loop;
 end if;
 select * into old from public.judge_reviews where team_id=p_team and judge_email=judge;
 if coalesce(old.version,0) is distinct from p_version then raise exception 'This review changed. Reload before saving.' using errcode='40001'; end if;
 insert into public.judge_reviews(event_id,team_id,judge_email,submission_id,scores,evidence,private_notes,status,rubric_version,entered_by,source)
 values(p_event,p_team,judge,sid,p_scores,p_evidence,coalesce(p_notes,''),case when p_complete then 'complete' else 'draft' end,e.rubric_version,private.email(),case when admin then p_source else 'online' end)
 on conflict(team_id,judge_email) do update set scores=excluded.scores,evidence=excluded.evidence,private_notes=excluded.private_notes,status=excluded.status,submission_id=excluded.submission_id,entered_by=excluded.entered_by,source=excluded.source,version=judge_reviews.version+1,updated_at=now() returning * into saved;
 insert into public.review_feedback(review_id,event_id,team_id,body) values(saved.id,p_event,p_team,coalesce(p_feedback,'')) on conflict(review_id) do update set body=excluded.body;
 update public.events set rubric_started_at=coalesce(rubric_started_at,now()) where id=p_event;
 perform private.audit(p_event,'save_review',saved.id::text,to_jsonb(old),to_jsonb(saved));return to_jsonb(saved);
end $$;

create function private.results(p_event uuid) returns jsonb language sql stable security definer set search_path='' as $$
 with judges as(select count(*) n from public.roster where event_id=p_event and active and 'judge'=any(roles)),
 progress as(select team_id,sum(score) total,count(*) n from public.checkpoint_assessments where event_id=p_event group by team_id),
 reviews as(select r.team_id,count(*) n,sum((select sum(value::numeric) from jsonb_each_text(r.scores))) total,
 count(*) filter(where r.submission_id<>(select s.id from public.submissions s where s.team_id=r.team_id order by s.number desc limit 1)) stale
 from public.judge_reviews r join public.roster j on j.event_id=r.event_id and j.email=r.judge_email and j.active and 'judge'=any(j.roles)
 where r.event_id=p_event and r.status='complete' group by r.team_id),
 averages as(select r.team_id,c.key,avg((r.scores->>c.key)::numeric) value from public.judge_reviews r join public.roster j on j.event_id=r.event_id and j.email=r.judge_email and j.active and 'judge'=any(j.roles) cross join public.criteria c where r.event_id=p_event and c.event_id=p_event and r.status='complete' group by r.team_id,c.key),
 totals as(select t.id team_id,t.name,coalesce(p.n,0) checkpoint_count,coalesce(r.n,0) review_count,j.n expected_judges,
 p.total progress,case when r.n>0 then r.total/r.n end pitch,case when r.n>0 and p.n>0 then r.total/r.n+p.total end total,
 (coalesce(p.n,0)=5 and coalesce(r.n,0)=j.n and j.n>0 and coalesce(r.stale,0)=0) complete,coalesce(r.stale,0) stale_reviews,
 (select jsonb_object_agg(a.key,a.value) from averages a where a.team_id=t.id) criteria
 from public.teams t cross join judges j left join progress p on p.team_id=t.id left join reviews r on r.team_id=t.id where t.event_id=p_event),
 ranked as(select *,case when complete then (select 1+count(*) from totals b where b.complete and (b.total>totals.total or (b.total=totals.total and b.pitch>totals.pitch))) end overall_rank,
 case when checkpoint_count=5 then (select 1+count(*) from totals b where b.checkpoint_count=5 and b.progress>totals.progress) end progress_rank from totals)
 select coalesce(jsonb_agg(to_jsonb(ranked) order by name),'[]'::jsonb) from ranked
$$;

create function public.organizer_action(p_event uuid,p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
#variable_conflict use_column
declare e public.events; before_event jsonb; team uuid; v_email text; v_roles text[]; r public.roster; cp integer;
begin
 select * into strict e from public.events where id=p_event for update;
 if not private.has_role(p_event,'organizer') then raise exception 'Organizer access required' using errcode='42501'; end if;
 before_event:=to_jsonb(e);
 if p_action='settings' then
  if coalesce((p_data->>'submissions_open')::boolean,e.submissions_open) and (case when p_data?'submission_deadline' then nullif(p_data->>'submission_deadline','')::timestamptz else e.submission_deadline end) is null then raise exception 'Set a submission cutoff before opening submissions'; end if;
  if (p_data->>'submissions_open')::boolean and (not coalesce((p_data->>'rubric_confirmed')::boolean,e.rubric_confirmed) or length(trim(coalesce(p_data->>'support_owner',e.support_owner)))=0) then raise exception 'Confirm the rubric and support owner before opening submissions'; end if;
  if (p_data->>'judging_open')::boolean and (not coalesce((p_data->>'rubric_confirmed')::boolean,e.rubric_confirmed) or not coalesce((p_data->>'materials_verified')::boolean,e.materials_verified) or length(trim(coalesce(p_data->>'support_owner',e.support_owner)))=0 or not exists(select 1 from public.roster where event_id=p_event and active and 'judge'=any(roles))) then raise exception 'Confirm rubric, material links, support owner and judge roster before opening judging'; end if;
  if not coalesce((p_data->>'scoring_locked')::boolean,e.scoring_locked) and (not coalesce((p_data->>'rubric_confirmed')::boolean,e.rubric_confirmed) or not exists(select 1 from public.advisor_assignments where event_id=p_event) or length(trim(coalesce(p_data->>'support_owner',e.support_owner)))=0) then raise exception 'Confirm rubric, support owner and advisor assignments before opening scoring'; end if;
  update public.events set submissions_open=coalesce((p_data->>'submissions_open')::boolean,submissions_open),submission_deadline=case when p_data?'submission_deadline' then nullif(p_data->>'submission_deadline','')::timestamptz else submission_deadline end,
   judging_open=coalesce((p_data->>'judging_open')::boolean,judging_open),scoring_locked=coalesce((p_data->>'scoring_locked')::boolean,scoring_locked),
   rubric_confirmed=coalesce((p_data->>'rubric_confirmed')::boolean,rubric_confirmed),materials_verified=coalesce((p_data->>'materials_verified')::boolean,materials_verified),support_owner=coalesce(p_data->>'support_owner',support_owner),current_checkpoint=coalesce((p_data->>'current_checkpoint')::integer,current_checkpoint),feedback_released=coalesce((p_data->>'feedback_released')::boolean,feedback_released) where id=p_event;
 elsif p_action='team' then
  select to_jsonb(t) into before_event from public.teams t where t.id=nullif(p_data->>'id','')::uuid and t.event_id=p_event;
  if nullif(p_data->>'id','') is null then insert into public.teams(event_id,name,presentation_order) values(p_event,p_data->>'name',coalesce((p_data->>'presentation_order')::integer,0)) returning id into team;
  else update public.teams set name=p_data->>'name',presentation_order=(p_data->>'presentation_order')::integer where id=(p_data->>'id')::uuid and event_id=p_event returning id into team;end if;
 elsif p_action='roster' then
  v_email:=lower(trim(p_data->>'email'));
  select jsonb_build_object('person',to_jsonb(r),'membership',(select to_jsonb(m) from public.memberships m where m.event_id=p_event and m.email=v_email)) into before_event from public.roster r where r.event_id=p_event and r.email=v_email;
  select array_agg(value) into v_roles from jsonb_array_elements_text(p_data->'roles');
  if v_roles is null then raise exception 'Choose at least one role';end if;
  if v_email=private.email() and (not 'organizer'=any(v_roles) or not coalesce((p_data->>'active')::boolean,true)) then raise exception 'You cannot remove your own organizer access'; end if;
  insert into public.roster(event_id,email,name,roles,active) values(p_event,v_email,p_data->>'name',v_roles,coalesce((p_data->>'active')::boolean,true)) on conflict(event_id,email) do update set name=excluded.name,roles=excluded.roles,active=excluded.active returning * into r;
  delete from public.memberships where event_id=p_event and memberships.email=r.email;
  if nullif(p_data->>'team_id','') is not null then
   if not 'student'=any(v_roles) then raise exception 'Only students have a team membership';end if;
   insert into public.memberships(event_id,email,team_id) values(p_event,v_email,(p_data->>'team_id')::uuid);
  end if;
 elsif p_action='assignment' then
  team:=(p_data->>'team_id')::uuid;cp:=(p_data->>'checkpoint')::integer;v_email:=lower(trim(p_data->>'advisor_email'));
  select to_jsonb(a) into before_event from public.advisor_assignments a where a.event_id=p_event and a.team_id=team and a.checkpoint=cp;
  if v_email='' then delete from public.advisor_assignments where team_id=team and checkpoint=cp and event_id=p_event;
  else
   if not exists(select 1 from public.roster where event_id=p_event and roster.email=v_email and active and 'advisor'=any(roster.roles)) then raise exception 'Choose an active advisor';end if;
   insert into public.advisor_assignments(event_id,team_id,checkpoint,advisor_email) values(p_event,team,cp,v_email) on conflict(team_id,checkpoint) do update set advisor_email=excluded.advisor_email;
  end if;
 elsif p_action='award' then
  select to_jsonb(a) into before_event from public.award_decisions a where a.event_id=p_event and a.award=p_data->>'award';
  if length(trim(coalesce(p_data->>'rationale','')))=0 then raise exception 'Record the award rationale';end if;
  insert into public.award_decisions(event_id,award,team_id,rationale,decided_by) values(p_event,p_data->>'award',(p_data->>'team_id')::uuid,p_data->>'rationale',private.email()) on conflict(event_id,award) do update set team_id=excluded.team_id,rationale=excluded.rationale,decided_by=excluded.decided_by,decided_at=now();
 else raise exception 'Unknown organizer action';end if;
 perform private.audit(p_event,p_action,coalesce(team::text,p_event::text),before_event,p_data,p_data->>'reason');return jsonb_build_object('ok',true,'id',team);
end $$;

create function private.released_feedback(e uuid,r uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.events ev join public.judge_reviews jr on jr.event_id=ev.id where ev.id=e and ev.feedback_released and jr.id=r and jr.status='complete' and private.member(e,jr.team_id))
$$;
drop policy feedback_read on public.review_feedback;
create policy feedback_read on public.review_feedback for select to authenticated using(private.released_feedback(event_id,review_id) or (private.has_role(event_id,'judge') and exists(select 1 from public.judge_reviews r where r.id=review_id and r.judge_email=private.email())));
drop policy event_read on public.events;
create policy event_read on public.events for select to authenticated using(exists(select 1 from public.roster r where r.event_id=events.id and r.email=private.email() and r.active));

create function public.organizer_results(p_event uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not private.has_role(p_event,'organizer') then raise exception 'Organizer access required' using errcode='42501';end if;
 return private.results(p_event);
end $$;
create function public.workspace(p_event uuid,p_role text) returns jsonb language plpgsql stable security invoker set search_path='' as $$
begin
 if not private.has_role(p_event,p_role) then raise exception 'Workspace access denied' using errcode='42501';end if;
 return jsonb_build_object(
 'event',(select to_jsonb(e) from public.events e where id=p_event),
 'teams',(select coalesce(jsonb_agg(to_jsonb(t) order by presentation_order,name),'[]') from public.teams t where event_id=p_event and (p_role='organizer' or (p_role='student' and private.member(p_event,t.id)) or (p_role='advisor' and private.assigned(p_event,t.id)) or (p_role='judge' and private.eligible(p_event,t.id)))),
 'memberships',(select coalesce(jsonb_agg(to_jsonb(m)),'[]') from public.memberships m where event_id=p_event),
 'projects',(select coalesce(jsonb_agg(to_jsonb(p)),'[]') from public.projects p where event_id=p_event and (p_role='organizer' or private.member(p_event,p.team_id))),
 'submissions',(select coalesce(jsonb_agg(to_jsonb(s) order by number desc),'[]') from public.submissions s where event_id=p_event and (p_role='organizer' or (p_role='student' and private.member(p_event,s.team_id)) or (p_role='advisor' and private.assigned(p_event,s.team_id)) or (p_role='judge' and private.eligible(p_event,s.team_id)))),
 'checkpoints',(select coalesce(jsonb_agg(to_jsonb(c) order by number),'[]') from public.checkpoints c where event_id=p_event),
 'criteria',(select coalesce(jsonb_agg(to_jsonb(c) order by position),'[]') from public.criteria c where event_id=p_event),
 'assignments',(select coalesce(jsonb_agg(to_jsonb(a)),'[]') from public.advisor_assignments a where event_id=p_event and (p_role='organizer' or private.assigned(p_event,a.team_id,a.checkpoint))),
 'assessments',(select coalesce(jsonb_agg(to_jsonb(a)),'[]') from public.checkpoint_assessments a where event_id=p_event and (p_role='organizer' or private.assigned(p_event,a.team_id,a.checkpoint))),
 'reviews',case when p_role in ('judge','organizer') then (select coalesce(jsonb_agg(to_jsonb(r)),'[]') from public.judge_reviews r where event_id=p_event and (p_role='organizer' or r.judge_email=private.email())) else '[]'::jsonb end,
 'feedback',(select coalesce(jsonb_agg(to_jsonb(f)),'[]') from public.review_feedback f where event_id=p_event and (p_role='organizer' or (p_role='student' and private.released_feedback(p_event,f.review_id)) or (p_role='judge' and exists(select 1 from public.judge_reviews r where r.id=f.review_id and r.judge_email=private.email())))),
 'artifacts',(select coalesce(jsonb_agg(to_jsonb(a)),'[]') from public.artifacts a where event_id=p_event and registered),
 'roster',case when p_role='organizer' then (select coalesce(jsonb_agg(to_jsonb(r) order by name),'[]') from public.roster r where event_id=p_event) else '[]'::jsonb end,
 'audit',case when p_role='organizer' then (select coalesce(jsonb_agg(to_jsonb(a)),'[]') from (select * from public.audit_log where event_id=p_event order by id desc limit 100) a) else '[]'::jsonb end,
 'awards',case when p_role='organizer' then (select coalesce(jsonb_agg(to_jsonb(a)),'[]') from public.award_decisions a where event_id=p_event) else '[]'::jsonb end,
 'results',case when p_role='organizer' then public.organizer_results(p_event) else '[]'::jsonb end);
end $$;

create function private.import_row(e uuid,kind text,r jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare t uuid; who text; v integer; scores jsonb;
begin
 if kind='roster' then
  if coalesce(r->>'team','')<>'' then select id into t from public.teams where event_id=e and name=r->>'team';if t is null then raise exception 'Unknown team: %',r->>'team';end if;end if;
  return public.organizer_action(e,'roster',jsonb_build_object('email',r->>'email','name',r->>'name','roles',to_jsonb(string_to_array(r->>'roles','|')),'team_id',t,'active',coalesce((nullif(r->>'active',''))::boolean,true)));
 end if;
 select id into t from public.teams where event_id=e and name=r->>'team';if t is null then raise exception 'Unknown team: %',r->>'team';end if;
 who:=lower(trim(r->>'scorer_email'));
 if kind='checkpoint' then
  select version into v from public.checkpoint_assessments where team_id=t and checkpoint=(r->>'checkpoint')::integer;
  return public.save_checkpoint(e,t,(r->>'checkpoint')::integer,(r->>'score')::integer,r->>'observation',coalesce(v,0),who,'csv');
 elsif kind='judge' then
  select version into v from public.judge_reviews where team_id=t and judge_email=who;
  select jsonb_object_agg(key,(r->>key)::integer) into scores from public.criteria where event_id=e;
  return public.save_review(e,t,coalesce(v,0),scores,coalesce((nullif(r->>'evidence',''))::jsonb,'{}'),coalesce(r->>'private_notes',''),coalesce(r->>'feedback',''),true,who,'csv');
 else raise exception 'Unknown import format';end if;
end $$;

create function public.import_scores(p_event uuid,p_kind text,p_rows jsonb,p_apply boolean default false,p_replace boolean default false) returns jsonb language plpgsql security definer set search_path='' as $$
declare row_data jsonb; report jsonb:='[]'; seen text[]:='{}'; row_key text; issue text; n integer:=0; replacement boolean; invalid boolean:=false; has_replacements boolean:=false;
begin
 perform 1 from public.events where id=p_event for update;
 if not private.has_role(p_event,'organizer') then raise exception 'Organizer access required' using errcode='42501';end if;
 if p_kind not in ('roster','checkpoint','judge') or jsonb_typeof(p_rows)<>'array' or jsonb_array_length(p_rows) not between 1 and 500 then raise exception 'Import 1 to 500 rows in a supported format';end if;
 -- Exercise exactly the real mutation functions inside a rolled-back subtransaction.
 for row_data in select value from jsonb_array_elements(p_rows) loop
  n:=n+1;issue:=null;replacement:=false;
  row_key:=case when p_kind='roster' then lower(trim(row_data->>'email')) else coalesce(row_data->>'team','')||':'||case when p_kind='checkpoint' then row_data->>'checkpoint' else lower(trim(row_data->>'scorer_email')) end end;
  if row_key is null or row_key=any(seen) then issue:='Duplicate or missing row identifier';else
   seen:=array_append(seen,row_key);
   replacement:=case when p_kind='roster' then exists(select 1 from public.roster where event_id=p_event and email=lower(trim(row_data->>'email')))
    when p_kind='checkpoint' then exists(select 1 from public.checkpoint_assessments a join public.teams t on t.id=a.team_id where a.event_id=p_event and t.name=row_data->>'team' and a.checkpoint::text=row_data->>'checkpoint')
    else exists(select 1 from public.judge_reviews a join public.teams t on t.id=a.team_id where a.event_id=p_event and t.name=row_data->>'team' and a.judge_email=lower(trim(row_data->>'scorer_email'))) end;
   begin
    perform private.import_row(p_event,p_kind,row_data);
    raise exception using errcode='Z0001',message='preview rollback';
   exception when sqlstate 'Z0001' then null;when others then issue:=sqlerrm;end;
  end if;
  invalid:=invalid or issue is not null;has_replacements:=has_replacements or replacement;
  report:=report||jsonb_build_array(jsonb_build_object('row',n,'key',row_key,'replacement',replacement,'error',issue));
 end loop;
 if p_apply then
  if invalid then raise exception 'Fix invalid rows before importing';end if;
  if has_replacements and not p_replace then raise exception 'Confirm score replacements before importing';end if;
  for row_data in select value from jsonb_array_elements(p_rows) loop perform private.import_row(p_event,p_kind,row_data);end loop;
  perform private.audit(p_event,'import_'||p_kind,p_event::text,null,jsonb_build_object('rows',n,'replacements',has_replacements));
 end if;
 return jsonb_build_object('rows',report,'valid',not invalid,'replacements',has_replacements,'applied',p_apply);
end $$;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('presentations','presentations',false,20971520,array['application/pdf']) on conflict(id) do nothing;
create policy presentation_upload on storage.objects for insert to authenticated with check(bucket_id='presentations' and exists(
 select 1 from public.artifacts a join public.events e on e.id=a.event_id where a.path=objects.name and a.created_by=auth.uid() and not a.registered and
 (private.has_role(e.id,'organizer') or (private.member(e.id,a.team_id) and (e.submission_deadline is null or clock_timestamp()<e.submission_deadline)))));
create policy presentation_download on storage.objects for select to authenticated using(bucket_id='presentations' and exists(select 1 from public.artifacts a where a.path=objects.name and a.registered));

-- No private mutation helper may be called directly by browser roles.
revoke execute on all functions in schema private from public,anon,authenticated;
grant execute on function private.email(),private.has_role(uuid,text),private.member(uuid,uuid),private.assigned(uuid,uuid,integer),private.eligible(uuid,uuid),private.released_feedback(uuid,uuid) to authenticated;
revoke execute on all functions in schema public from public,anon;
grant execute on function public.save_project(uuid,uuid,integer,jsonb,boolean,text,boolean),public.prepare_artifact(uuid,uuid,text,integer),public.register_artifact(uuid),public.save_checkpoint(uuid,uuid,integer,integer,text,integer,text,text),public.save_review(uuid,uuid,integer,jsonb,jsonb,text,text,boolean,text,text),public.organizer_action(uuid,text,jsonb),public.organizer_results(uuid),public.workspace(uuid,text),public.import_scores(uuid,text,jsonb,boolean,boolean) to authenticated;
