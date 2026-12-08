// src/components/Slogan.jsx

import { useState } from "preact/hooks";

export default function Slogan({ slogans }) {


    const [number] = useState(() => Math.floor(Math.random() * slogans.length));
    const slogan = useState(slogans[number]);

    return (
        <q>{slogan}</q>
    );

}