1796

Tue Oct 12 2021 11:39:43 GMT+0000 (temps universel coordonné)

 default rule of five c++

class X {
    public: X() =
        default;
    X(X
            const & other) =
        default;
    X & operator = (X
            const & other) =
        default;
    X(X && other) =
        default;
    X & operator = (X && other) =
        default;
    ~X() =
        default;
};

