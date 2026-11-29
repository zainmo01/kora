-- Run once in Supabase SQL editor (free tier).
create extension if not exists pg_cron; create extension if not exists http;
create table if not exists matches(mid text primary key, kickoff timestamptz, home text, away text, hs int, as_ int, status text);
create table if not exists predictions(uid uuid references auth.users default auth.uid(), mid text, h int check(h between 0 and 30), a int check(a between 0 and 30), kickoff timestamptz not null, home text, away text, primary key(uid,mid));
alter table predictions enable row level security; alter table matches enable row level security;
create policy "own read" on predictions for select using (uid=auth.uid());
create policy "own write" on predictions for insert with check (uid=auth.uid() and now()<kickoff);
create policy "own update" on predictions for update using (uid=auth.uid() and now()<kickoff) with check (uid=auth.uid() and now()<kickoff);
create policy "read matches" on matches for select using (true);
create or replace view leaderboard as
 select p.uid, coalesce(u.raw_user_meta_data->>'name','لاعب') as name,
  sum(case when m.hs=p.h and m.as_=p.a then 3 when sign(p.h-p.a)=sign(m.hs-m.as_) then 1 else 0 end)::int as points
 from predictions p join matches m on m.mid=p.mid and m.status='post' join auth.users u on u.id=p.uid group by p.uid,u.raw_user_meta_data->>'name';
grant select on leaderboard to anon,authenticated;
create or replace function sync_matches() returns void language plpgsql security definer as $$
declare j jsonb; lg text; m jsonb;
begin
 select content::jsonb into j from http_get('https://zainmo01.github.io/kora/data.json');
 for lg in select jsonb_object_keys(j->'leagues') loop
  for m in select jsonb_array_elements(j->'leagues'->lg->'matches') loop
   insert into matches values(lg||'_'||(m->>'date')||'_'||(m->>'home'),(m->>'date')::timestamptz,m->>'home_ar',m->>'away_ar',(m->>'home_score')::int,(m->>'away_score')::int,m->>'status')
   on conflict(mid) do update set hs=excluded.hs,as_=excluded.as_,status=excluded.status;
  end loop; end loop;
end $$;
select cron.schedule('sync-matches','*/10 * * * *','select sync_matches()');
