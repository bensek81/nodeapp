197

Mon Oct 04 2021 19:24:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular pipe first letter uppercase  ?

{
    {
        value_expression | titlecase
    }
}
transform(value: string): string {
    let first = value.substr(0, 1).toUpperCase();
    return first + value.substr(1);
}

