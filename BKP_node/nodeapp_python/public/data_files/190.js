190

Tue Oct 12 2021 11:27:46 GMT+0000 (temps universel coordonné)

 Python sort dataframe by list

# sorts the dataframe so resulting order of ColumnName matches order in list df = df.set_index(ColumnName).reindex(list_to_sort_by).reset_index()

