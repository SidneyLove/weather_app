export const OtherInfo = ({info}) => {
    switch (info) {
        case "humidity": return "Влажность";
        case "rainfall": return "Осадки";
        case "sky": return "Облачность";
        default: return info + ":00";
    }
}