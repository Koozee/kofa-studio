import { useState } from "react";
import koHead from "../../assets/images/Ko/ko-head.webp";
import faHead from "../../assets/images/Fa/fa-head.webp";
import koHeadHappy from "../../assets/images/Ko/ko-head-happy.webp";
import faHeadHappy from "../../assets/images/Fa/fa-head-happy.webp";

type CharType = "Ko" | "Fa";

interface Props {
    char: CharType;
    setChar: (char: CharType) => void;
    selectedChar: CharType;
}

const getCharImage = (char: CharType, showHappy: boolean) => {
    if (showHappy) {
        return char === "Ko" ? koHeadHappy.src : faHeadHappy.src;
    }
    return char === "Ko" ? koHead.src : faHead.src;
}

export const ButtonSelectChar = ({char, setChar, selectedChar}: Props) => {
    const [isHovered, setIsHovered] = useState(false);
    const isSelected = selectedChar === char;
    const showHappy = isSelected || isHovered;
    
    const baseClasses = "w-full sm:w-72 h-auto flex justify-around items-center p-4 font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer transition-all duration-300";
    
    let colorClasses = "";
    if (char === "Ko") {
        colorClasses = isSelected 
            ? "bg-blue-600 border-blue-600 text-white focus:ring-blue-600" 
            : "bg-transparent border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-600";
    } else {
        colorClasses = isSelected 
            ? "bg-amber-600 border-amber-600 text-white focus:ring-amber-600" 
            : "bg-transparent border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white focus:ring-amber-600";
    }

    return (
        <button 
            onClick={() => setChar(char)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`${baseClasses} ${colorClasses}`}
        >
            <img className="w-[30%] h-auto pointer-events-none" src={getCharImage(char, showHappy)} alt={char} />
            <div className="text-4xl sm:text-5xl lg:text-7xl font-bold">{char}</div>
        </button>
    )
}