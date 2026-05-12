use ('base1')
db.medicamentos.drop()
db.medicamentos.insertOne(
{
_id: 1,
nombre: 'Sertal',
laboratorio: 'Roche',
precio: 5.2,
cantidad: 100
}
)
db.medicamentos.insertOne(
{
_id: 2,
nombre: 'Buscapina',
laboratorio: 'Roche',
precio: 4.10,
cantidad: 200
}
)
db.medicamentos.insertOne(
{
_id: 3,
nombre: 'Amoxidal 500',
laboratorio: 'Bayer',
precio: 15.60,
cantidad: 100
}
)
db.medicamentos.insertOne(
{
_id: 4,
nombre: 'Paracetamol 500',
laboratorio: 'Bago',
precio: 1.90,
cantidad: 200
}
)
db.medicamentos.insertOne(
{
_id: 5,
nombre: 'Bayaspirina',
laboratorio: 'Bayer',
precio: 2.10,
cantidad: 150
}
)
db.medicamentos.insertOne(
{
_id: 6,
nombre: 'Amoxidal jarabe',
laboratorio: 'Bayer',
precio: 5.10,
cantidad: 50
}
)