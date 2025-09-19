import './Orcamento.css'


function Orcamentos() {



    return (

        <>
            <div className='card'>

                <input type="text"
                    placeholder='Descrição' />


                <input type="number"
                    placeholder='Quantidade' />


                <input type="number"
                    placeholder='Valor Unitario'
                    inputMode="numeric"
                />

                <table>
                
                </table>
            </div>



        </>

    )

}
export default Orcamentos