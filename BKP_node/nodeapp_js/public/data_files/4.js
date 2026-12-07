4

Tue Oct 12 2021 12:25:59 GMT+0000 (temps universel coordonné)

 "react native" component dynamic children props

const the_children = () => ( < Text > Hello < /Text>) ... <Component children={the_children}></Component > ...
        export const Component = ({
                children
            }) => {
                return ( < View > {
                            !!children && children()
                        } < /View>     ); };

