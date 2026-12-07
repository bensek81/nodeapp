3214

Tue Oct 12 2021 10:59:02 GMT+0100 (GMT+01:00)

 postgresql add enum value

ALTER TYPE enum_type
ADD
  VALUE 'new_value';
-- appends to list ALTER TYPE enum_type ADD VALUE 'new_value' BEFORE 'old_value'; ALTER TYPE enum_type ADD VALUE 'new_value' AFTER 'old_value';

