export    function dayName (day) {
        switch (day) {
            case "monday": return "Понедельник";
            case "tuesday": return "Вторник";
            case "wednesday": return "Среда";
            case "thursday": return "Четверг";
            case "friday": return "Пятница";
            case "saturday": return "Суббота";
            case "sunday": return "Воскресенье";
            default: return;
        }
    }