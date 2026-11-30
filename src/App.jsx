-- Glossário (siglas e termos do treino) na Biblioteca. Rode UMA vez no SQL Editor do Supabase.
-- Leitura livre (sem senha); criar/editar/apagar pede a senha do treinador no app.
create table if not exists glossario (
  id uuid primary key default gen_random_uuid(),
  termo text not null,
  descricao text not null default '',
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create unique index if not exists glossario_termo_uq on glossario ((lower(termo)));
alter table glossario enable row level security;
drop policy if exists glossario_all on glossario;
create policy glossario_all on glossario for all to anon, authenticated using (true) with check (true);

-- Termos iniciais (pode editar ou apagar pelo app; não repete se já existirem)
insert into glossario (termo, descricao) values
  ('AMRAP', 'As Many Rounds (ou Reps) As Possible: fazer o máximo de rounds ou repetições possíveis dentro de um tempo definido.'),
  ('EMOM', 'Every Minute On the Minute: a cada minuto, no início do minuto, faz-se a tarefa. O tempo que sobrar do minuto é descanso.'),
  ('FOR TIME', 'Completar o trabalho proposto no menor tempo possível.'),
  ('RX', 'Treino feito exatamente como prescrito, com as cargas, repetições e padrões de movimento indicados.'),
  ('SCALED', 'Versão adaptada do treino, com carga, volume ou movimentos ajustados ao nível de cada aluno.'),
  ('TABATA', 'Intervalos de 20 segundos de esforço máximo e 10 segundos de descanso, repetidos por 8 rounds (4 minutos no total).'),
  ('WOD', 'Workout Of the Day: o treino do dia.'),
  ('ROUND', 'Uma volta completa da sequência de exercícios do treino.')
on conflict ((lower(termo))) do nothing;
-- BARBELL CYCLING e outros termos do CT: adicione pelo app, com a sua descrição.
