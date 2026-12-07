29

Tue Oct 12 2021 11:36:26 GMT+0000 (temps universel coordonné)

 << in c++

template < typename T > std::ostream & operator << (std::ostream & out,
    const std::vector < T > & v) {
    for (size_t i = 0; i < v.size(); i++) out << v[i] << std::endl;
    return out;
}

