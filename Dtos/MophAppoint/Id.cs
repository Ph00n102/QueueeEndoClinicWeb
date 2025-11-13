using System;
using System.Text.Json.Serialization;

namespace QueueeEndoClinicWeb.Dtos.MophAppoint;

public class Id
{
    [JsonPropertyName("oid")]
    public string Oid { get; set; } = string.Empty;
}
