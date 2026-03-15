import React,{useState} from "react";
import { getAssetUrl } from "../lib/api";

function Shoppingsinglecart(props){
    const [isHover, setIsHover] = useState(false);

    function setIsHoverTrue(){
        setIsHover(true);
    }

    function setIsHoverFalse(){
        setIsHover(false);
    }

    function close(){
        props.onRemove();
    }

    return(
        <>
        <div className="row text-warning justify-content-center pt-2" onMouseEnter={setIsHoverTrue} onMouseOut={setIsHoverFalse}>
                <div className="col-2 bg-warning p-2 text-center rounded" onMouseEnter={setIsHoverTrue}>
                <img className="rounded" style={{width: "100%"}} onMouseEnter={setIsHoverTrue} src={getAssetUrl(props.imgurl)} alt={props.title}/></div>
                <div className="col-2 text-center" onMouseEnter={setIsHoverTrue}>{props.title}</div>
                <div className="col-2 text-center" onMouseEnter={setIsHoverTrue}>${props.price}</div>
                <div className="col-2" onMouseEnter={setIsHoverTrue}>
                    <div className="container" onMouseEnter={setIsHoverTrue}>
                        <div className="row" onMouseEnter={setIsHoverTrue}>
                            <div className="col-12 text-center" onMouseEnter={setIsHoverTrue}><p onMouseEnter={setIsHoverTrue}>{props.qty}</p></div>
                        </div>
                    </div>
                </div>
                <div className="col-3" onMouseEnter={setIsHoverTrue}>
                    <div className="container" onMouseEnter={setIsHoverTrue}>
                        <div className="row" onMouseEnter={setIsHoverTrue}>
                            <div className="col-8 text-center pt-2" onMouseEnter={setIsHoverTrue}>${Number(props.price)*Number(props.qty)}</div>
                            <div style={{visibility: isHover ? "visible" : "hidden"}} className="col-4 text-right pt-2" onMouseEnter={setIsHoverTrue}>
                            <i onMouseEnter={setIsHoverTrue} onClick={close} className="fas fa-times" style={{color: "red", cursor:"pointer"}}></i>
                            </div>
                         </div>
                        </div>
                </div>
            </div>

            <hr/>
            </>
    );
}

export default Shoppingsinglecart;
