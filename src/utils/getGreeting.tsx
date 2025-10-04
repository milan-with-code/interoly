import { Sun, Moon, CloudSun, CloudMoon } from "lucide-react";

export function getGreeting(name: string) {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        return {
            icon: <Sun size={24} color="#FFD94F" />,
            text: `Good Morning, ${name}!`,
        };
    } else if (hour >= 12 && hour < 17) {
        return {
            icon: <CloudSun size={24} color="#FDB813" />,
            text: `Good Afternoon, ${name}!`,
        };
    } else if (hour >= 17 && hour < 20) {
        return {
            icon: <CloudMoon size={24} color="#A3BFFA" />,
            text: `Good Evening, ${name}!`,
        };
    } else {
        return {
            icon: <Moon size={24} color="#6B7280" />,
            text: `Good Night, ${name}!`,
        };
    }
}
