448

Thu Oct 14 2021 20:40:50 GMT+0100 (GMT+01:00)

 frameworks  nodejs  node express table view

< table >
    <
    tr >
    <
    th > id < /th><th>Name</th >
    <
    /tr>

    <
    %
    for (var i = 0; i < data.length; i++) {
        % >
        <
        tr >
            <
            td > < %= data[i].id % > < /td> <
            td > < %= data[i].name % > < /td> <
            /tr>     <
            %
    } % >
    <
    /table>

