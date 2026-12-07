148

Mon Oct 04 2021 19:24:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  add props to jsx element  ?

function AddExtraProps(Component, extraProps) {
    return <Component.type {
        ...Component.props
    } {
        ...extraProps
    }
    />; } 
    var clonedElementWithMoreProps = React.cloneElement(this.mainContent, {
        anotherMessage: "nice to meet ya!"
    }); // now render the new cloned element? //Deep Copy

