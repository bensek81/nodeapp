1803

Mon Oct 04 2021 19:27:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  reactive localstorage in react  ?

function useStorageWatcher(key) {
    const [val, setVal] = useState(localStorage.get(key));
    useEffect(() => {
        const handler = () => val !== localStorage.get(key) && setVal(localStorage.get(key));
        window.addEventListener("storage", handle);
        () => window.removeEventListener("storage", handler);
    }, []);
    useEffect(() => {
        setVal(localStorage.get(key));
    }, [key]);
    return val;
}

