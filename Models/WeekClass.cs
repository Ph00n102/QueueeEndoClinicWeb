using System;

namespace QueueeEndoClinicWeb.Models;

public class WeekClass
{
    public List<DayEvent> Dates {get; set;} = new List<DayEvent>();
}
