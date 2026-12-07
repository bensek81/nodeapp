64

Tue Oct 12 2021 12:26:06 GMT+0000 (temps universel coordonné)

 Consider using '--resolveJsonModule

add "resolveJsonModule": true key in tsconfig.json {
    "compilerOptions": {
        "target": "es2015",
        "module": "commonjs",
        "strict": true,
        "moduleResolution": "node",
        "resolveJsonModule": true
    }
}
add to tsconfig.json {
    ..."resolveJsonModule": true
}
}
declare module "*.json" {
    const value: any;
    export default value;
}
__code - examples__javascript__Consider_using_ '--resolveJsonModule__?
add "resolveJsonModule": true key in tsconfig.json {
    "compilerOptions": {
        "target": "es2015",
        "module": "commonjs",
        "strict": true,
        "moduleResolution": "node",
        "resolveJsonModule": true
    }
}
add to tsconfig.json {
    ..."resolveJsonModule": true
}
}
declare module "*.json" {
    const value: any;
    export default value;
}

