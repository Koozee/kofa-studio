import { useEffect, useRef, useState } from "react";
import { ButtonSelectChar } from "../ui/ButtonSelectChar";
import CardAboutChar from "../ui/CardAboutChar";
import bgDoodleKo from "../../assets/images/Ko/bg-doodle-ko.webp";
import bgDoodleFa from "../../assets/images/Fa/bg-doodle-fa.webp";
import koIdle from "../../assets/images/Ko/ko-idle.webp";
import koPose1 from "../../assets/images/Ko/ko-pose1.webp";
import koPose2 from "../../assets/images/Ko/ko-pose2.webp";
import faIdle from "../../assets/images/Fa/fa-idle.webp";
import faPose1 from "../../assets/images/Fa/fa-pose1.webp";
import faPose2 from "../../assets/images/Fa/fa-pose2.webp";

export default function About() {
    const [selectedChar, setSelectedChar] = useState<"Ko" | "Fa">("Ko");
    const [pose, setPose] = useState(0);

    const poses = [
        selectedChar === "Ko" ? koIdle.src : faIdle.src,
        selectedChar === "Ko" ? koPose1.src : faPose1.src,
        selectedChar === "Ko" ? koPose2.src : faPose2.src,
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setPose((prevPose) => (prevPose < poses.length - 1 ? prevPose + 1 : 0));
        }, 3000);

        return () => clearInterval(interval);
    }, [poses.length]);

    return (
        <section id="about" className="w-full py-12 sm:py-16 scroll-mt-8">
            <h1 className="text-center font-bold text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-5 px-5">Tentang Kami</h1>
            <h2 className="text-center text-xl sm:text-3xl lg:text-4xl font-light px-5">Kenalan dengan kami lebih dekat yuk!</h2>
            <div className="w-full flex justify-center gap-5 sm:gap-10 mt-8 mb-8 px-5">
                <ButtonSelectChar
                    char="Ko"
                    setChar={setSelectedChar}
                    selectedChar={selectedChar}
                />
                <ButtonSelectChar
                    char="Fa"
                    setChar={setSelectedChar}
                    selectedChar={selectedChar}
                />
            </div>
            <CardAboutChar
                char={selectedChar}
                bgImgSrc={selectedChar === "Ko" ? bgDoodleKo.src : bgDoodleFa.src}
                charImgSrc={poses[pose]}
            />
        </section>
    );
}
