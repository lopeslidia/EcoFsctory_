import "./sustainabilityCard.css";


function SustainabilityCard({titulo, valor, unidade, icone}){

    return(

        <div className="sustainability-card">

            <div className="card-icon">
                {icone}
            </div>


            <div>

                <h3>
                    {titulo}
                </h3>


                <p className="card-value">
                    {valor} {unidade}
                </p>


            </div>


        </div>

    );

}


export default SustainabilityCard;