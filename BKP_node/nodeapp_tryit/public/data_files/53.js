53

Fri Oct 15 2021 10:19:57 GMT+0000 (temps universel coordonné)

php filter1

< !DOCTYPE html >
    <
    html >
    <
    head >
    <
    style >
    table, th, td {
        border: 1 px solid black;
        border - collapse: collapse;
    }
th, td {
    padding: 5 px;
} <
/style> <
/head> <
body >

    <
    table >
    <
    tr >
    <
    td > Filter Name < /td> <
    td > Filter ID < /td> <
    /tr> <
    ? php
foreach(filter_list() as $id => $filter) {
        echo '<tr><td>'.$filter.
        '</td><td>'.filter_id($filter).
        '</td></tr>';
    } ?
    >
    <
    /table>

    <
    /body> <
    /html>

