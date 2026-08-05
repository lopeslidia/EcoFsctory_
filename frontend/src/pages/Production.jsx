import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";

import ProductionForm from "../components/productionForm/productionForm";
import ProductionTable from "../components/productionTable/productionTable";

import "./Production.css";

function Production(){

    return(

        <>

            <Sidebar/>

            <div className="production-page">

                <Header/>

                <div className="production-content">

                    <h1 className="production-title">

                        Controle de Produção

                    </h1>

                    <div className="production-grid">

                        <ProductionForm/>

                        <ProductionTable/>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Production;