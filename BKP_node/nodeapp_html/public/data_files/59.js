59

Tue Oct 12 2021 10:38:57 GMT+0000 (temps universel coordonné)

 Each child in a list should have a unique "key" prop.

< ul > {
        ["Item1", "Item2", "Item3"].map(item => < li key = "{item}" > {
                item
            } < /li>   )} </ul >
            const numbers = [1, 2, 3, 4, 5];
            const listItems = numbers.map((number) => < li key = {
                        number.toString()
                    } > {
                        number
                    } < /li> ); <
                    ul > {
                        ["Item1", "Item2", "Item3"].map(item => < li > {
                                item
                            } < /li>   )} </ul >
                            <
                            ul > {
                                ["Item1", "Item2", "Item3"].map(item => < li key = "{item}" > {
                                        item
                                    } < /li>   )} </ul >
                                    Warning: Each child in a list should have a unique "key"
                                    prop

