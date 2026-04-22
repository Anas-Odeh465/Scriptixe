import ScriptixeBlack from '../../assets/Scriptixe black.png'

export default function Logo(){
    return(
        <img src={ScriptixeBlack} onDragStart={(e) => e.preventDefault()} 
            onContextMenu={(e) => e.preventDefault()} draggable="false" 
            alt="ScriptixeBlack" className='size-36 -mt-10 select-none'
        />
    )
}