1610

Mon Oct 04 2021 19:27:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  next link params  ?

-- -- -- -- -- -- - index.js-- -- -- -- -- -- -- -
    import Link from "next/link"
export default function IndexPage() {
    return ( < Link href = {
        {
            pathname: "/about",
            query: {
                id: "test"
            },
        }
    } > < a > About page < /a>     </Link > )
}-- -- -- -- -- -- - about.js-- -- -- -- -- -- -- -
    import {
        useRouter
    } from "next/router"
export default function AboutPage() {
    const router = useRouter() const {
        query: {
            id
        },
    } = router
    return <div > About us: {
        id
    } < /div> }

