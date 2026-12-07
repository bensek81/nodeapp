1798

Tue Oct 12 2021 10:56:37 GMT+0100 (GMT+01:00)

 mariadb add foreign key

alter table
  group_a
add
  constraint fk_b_in_a foreign key(` b_id `) references group_b(` b_id `) on delete
set
  null on
update
set
  null;
alter table
  caixa
add
  foreign key (idcaixafluxo) references caixafluxo (idcaixafluxo);

