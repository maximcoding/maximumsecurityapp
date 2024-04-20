const throttle = (func, delay) => {
    let throttling = false;

    return (...args) => {
        if (!throttling) {
            throttling = true;
            func(...args);
            setTimeout(() => {
                throttling = false;
            }, delay);
        }
    };
};

export default throttle