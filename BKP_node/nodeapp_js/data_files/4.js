4

Mon Oct 04 2021 19:23:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  "react native" component dynamic children props  ?

const the_children = () => ( < Text > Hello < /Text>) ... <Component children={the_children}></Component > ...
        export const Component = ({
                children
            }) => {
                return ( < View > {
                            !!children && children()
                        } < /View>     ); };

