const db = require("../config/db")


const addProduct = (req, res) => {
    const { id, name, price } = req.body
    const sql = "insert into products (id, name, price) values (?,?,?)"

    db.query(sql, [id, name, price], (err, data) => {
        if (err) {
            console.log(err)
        }
        res.send("added")
    })
}

const getAllProducts = (req, res) => {
    const sql = "select * from products"

    db.query(sql, (err, data) => {
        if (err) {
            console.log(err)
        }
        res.send(data)
    })
}


const updateProduct = (req, res) => {
    const { name, price } = req.body
    const id = req.params.id

    const sql = "update products set name=?,price=? where id=?"
    db.query(sql, [ name, price,id], (err, data) => {
        if (err) {
            console.log(err)
        }
        res.send('update success')
    })
}

const deleteProduct = (req,res)=>{
    const id = req.params.id
    const sql="delete from products where id=?"

    db.query(sql,[id],(err,data)=>{
        if(err){
            console.log(err)
        }
        res.send('delete success')
    })
}


module.exports = { addProduct, getAllProducts, updateProduct ,deleteProduct}
