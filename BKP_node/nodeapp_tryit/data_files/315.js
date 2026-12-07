315

Mon Oct 04 2021 19:24:32 GMT+0100 (GMT+01:00)

  code-examples  javascript  clearinterval in useEffect  ?

let intervalID;
useEffect(() => {
    if (isRunning) {
        intervalID = setInterval(() => {
            dispatch({
                type: "tic-toc"
            });
        }, 1000);
    }
    return () => clearInterval(intervalID);
}, [isRunning]);

