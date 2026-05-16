
function Table({ data, deleteProduct, editProduct }) {
  return (
    <div className="table-container dashboard">

      <table>

        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {data.map((product, index) => (
            <tr key={product.id}>

              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>

              <td>
                <div className="actions">

                  <button
                    className="edit"
                    onClick={() => editProduct(product)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>

                </div>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}
export default Table