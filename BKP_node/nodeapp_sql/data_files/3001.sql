3001

Tue Oct 12 2021 10:58:40 GMT+0100 (GMT+01:00)

 oracle tablespace usage

SELECT
  T1.TABLESPACE_NAME,
  T1.BYTES / 1024 / 1024 as "bytes_used (Mb)",
  T2.BYTES / 1024 / 1024 as "bytes_free (Mb)",
  T2.largest / 1024 / 1024 as "largest (Mb)",
  round(((T1.BYTES - T2.BYTES) / T1.BYTES) * 100, 2) percent_used
FROM
  (
    select
      TABLESPACE_NAME,
      sum(BYTES) BYTES
    from
      dba_data_files
    group by
      TABLESPACE_NAME
  ) T1,
  (
    select
      TABLESPACE_NAME,
      sum(BYTES) BYTES,
      max(BYTES) largest
    from
      dba_free_space
    group by
      TABLESPACE_NAME
  ) T2
where
  T1.TABLESPACE_NAME = T2.TABLESPACE_NAME
order by
  ((T1.BYTES - T2.BYTES) / T1.BYTES) desc;
-- Size and usage of tablespaces SELECT T1.TABLESPACE_NAME,        T1.BYTES / 1024 / 1024   as                        "bytes_used (Mb)",        T2.BYTES / 1024 / 1024   as                        "bytes_free (Mb)",        T2.largest / 1024 / 1024 as                        "largest (Mb)",        round(((T1.BYTES - T2.BYTES) / T1.BYTES) * 100, 2) percent_used FROM (          select TABLESPACE_NAME,                 sum(BYTES) BYTES          from dba_data_files          group by TABLESPACE_NAME      ) T1,      (          select TABLESPACE_NAME,                 sum(BYTES) BYTES,                 max(BYTES) largest          from dba_free_space          group by TABLESPACE_NAME      ) T2 where T1.TABLESPACE_NAME = T2.TABLESPACE_NAME order by ((T1.BYTES - T2.BYTES) / T1.BYTES) desc;
CREATE TABLESPACE TBS_NOME_TABLESPACE DATAFILE 'NOME_DATAFILE.dbf' SIZE 40M ONLINE;
CREATE TABLE TB_NOME_TABELA (CODIGO NUMBER(38)) TABLESPACE TBS_NOME_TABLESPACE;

