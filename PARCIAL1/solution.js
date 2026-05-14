// printjson(db.peliculas.find(
//     {},
//     {
//         titulo: 1,
//         genero: 1,
//         _id: 0
//     }
// ).toArray());


// printjson(db.funciones.find(
//     {
//         sala: "Sala 1"
//     },
//     {
//         fecha: 1,
//         sala: 1,
//         _id: 0
//     }
// ).toArray());

// db.funciones.deleteMany({
//     sala: "Sala 3"
// })


// db.funciones.aggregate([
//     {$match: {entradasVendidas: {$gt: 100}}},
//     {$project: {
//         fecha: 1,
//         sala: 1,
//         entradasVendidas: 1,
//         _id: 0
//     }}
// ])

// db.peliculas.aggregate([
//     {$match: {disponible: true}},
//     {$project: {
//         titulo: 1,
//         genero: 1
//     }}
// ])


// db.peliculas.updateOne(
//     {_id: 1},
//     {$set: {disponible: false}}
// )

// printjson(db.peliculas.find().toArray());

// db.funciones.updateMany(
//     {sala: "Sala 2"},
//     {$inc: {precioEntrada: 100}}
// )

// printjson(db.funciones.find().toArray());

// db.funciones.aggregate([
//     {$group: {
//         _id: "$sala",
//         totalEntradasVendidas: {$sum: "$entradasVendidas"}
//     }}
// ])

db.funciones.aggregate([
    {$lookup: {
        from: "peliculas",
        localField: "pelicula_id",
        foreignField: "_id",
        as: "pelicula_info"
    }},
    {$unwind: "$pelicula_info"},
    {
        $project: {
            "pelicula_info.titulo": 1,
            sala: 1,
            _id: 0
        }
    }
])

