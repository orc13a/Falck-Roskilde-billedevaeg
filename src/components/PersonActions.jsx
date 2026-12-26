import { useEffect, useState } from "react";
import { Button, View } from "reshaped";
import { IconArrowUp, IconPlus } from "@tabler/icons-react";
import "../css/PersonActions.css";

export default function PersonActions({ onAdd }) {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const update = () => setShowTop(window.scrollY > 100);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    function scrollToTop() {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    }

    return (
        <View className="person-actions" direction="row" gap={3}>
            {showTop && (
                <Button rounded size="large" variant="solid" color="neutral"
                    icon={<IconArrowUp size={22} />} onClick={scrollToTop}
                    attributes={{ "aria-label": "Til toppen", title: "Til toppen" }} />
            )}
            <Button rounded size="large" variant="solid" color="primary"
                icon={<IconPlus size={22} />} onClick={onAdd}
                attributes={{ "aria-label": "Tilføj person", title: "Tilføj person" }} />
        </View>
    );
}
