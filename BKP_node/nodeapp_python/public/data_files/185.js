185

Tue Oct 12 2021 11:27:45 GMT+0000 (temps universel coordonné)

 Python magickmock constraint errors

def test_check_unique_constraint(log): mock_field = mock.MagicMock() mock_field.descriptor = {
    'primaryKey': True
}
mock_field.constraints['unique'] = True cells1 = [goodtables.cells.create_cell('name', 'value', mock_field, row_number = 1, column_number = 1), goodtables.cells.create_cell('value', '50', mock_field, row_number = 1, column_number = 2), ] cells2 = [goodtables.cells.create_cell('name', 'value', mock_field, row_number = 2, column_number = 1), goodtables.cells.create_cell('value', '100', mock_field, row_number = 2, column_number = 2), ] duplicate_row = UniqueConstraint() errors = duplicate_row.check_row(cells1) errors += duplicate_row.check_row(cells2) assert log(errors) == [(2, 1, 'unique-constraint'), ]

