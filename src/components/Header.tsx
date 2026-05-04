import type { ReactElement } from "react"

type HeadingProp = {title: string}

const Header = ({title}: HeadingProp): ReactElement => {
    return (<h1>{title} </h1>)
}

export default Header