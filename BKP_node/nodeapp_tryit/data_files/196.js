196

Mon Oct 04 2021 19:24:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular pipe conditionally  ?

{
    {
        variable.value ? (variable.text | SomePipe) : (variable.text | pipe2)
    }
}
// Use ternary operator to be able to use a pipe on a certain condition  {{variable.value ? (variable.text | SomePipe) : (variable.text | pipe2)}}

