import  {  useState } from 'react'

export function Form() {
    const [obj, setobj] = useState({
        city: "",
        state: "",
        country: ""
    })

    const [arr, setarr] = useState([])

    const [selected, setselected] = useState(null)
    const [search, setsearch] = useState('')

    const change = (e) => {
        setobj({ ...obj, [e.target.name]: e.target.value })
    }
    const submit = (e) => {
        e.preventDefault()

        setarr([...arr, obj])

        setobj({
            city: "",
            state: "",
            country: ""
        })
    }





    return (
        <>

            <div className="container">
                <div className="form-card">
                    <h2>Enter Your Place</h2>

                    <form onSubmit={submit}>
                        <input
                            type="text"
                            name="city"
                            value={obj.city}
                            onChange={change}
                            placeholder="Enter Your City"
                            required
                        />

                        <input
                            type="text"
                            name="state"
                            value={obj.state}
                            onChange={change}
                            placeholder="Enter Your State"
                            required
                        />

                        <input
                            type="text"
                            name="country"
                            value={obj.country}
                            onChange={change}
                            placeholder="Enter Your Country"
                            required
                        />
                        <button type="submit"> Submit</button>

                        <input
                            type="text"
                            placeholder="Search by city..."
                            value={search}
                            onChange={(e) => setsearch(e.target.value)}
                        />


                        <div className="data-list">
                            {arr.filter((item) =>
                                item.city.toLowerCase().includes(search.toLowerCase())
                            )


                                .map((item, index) => (
                                    <div key={index} className="card">
                                        <div>
                                            <h3 onClick={() => { setselected(item) }}>{item.city} </h3>
                                        </div>

                                    </div>
                                ))}
                        </div>
                    </form>


                </div>

                {selected && (
                    <div>
                        <h3 >City Details : </h3>

                        <p>Name    : {selected.city}</p>
                        <p>State   : {selected.state}</p>
                        <p>Country : {selected.country}</p>
                    </div>
                )}
            </div>






        </>
    )
}

export default Form