alter table public.medicine_cabinet
  add column if not exists inventory_status text not null default 'Disponibile';

alter table public.medicine_cabinet
  drop constraint if exists medicine_cabinet_inventory_status_check;

alter table public.medicine_cabinet
  add constraint medicine_cabinet_inventory_status_check
  check (inventory_status in ('Disponibile', 'Buttato', 'Terminato'));
