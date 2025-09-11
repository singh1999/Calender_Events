using CalendarEventsApi.Models;
using CalendarEventsApi.Services;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.WebHost.UseUrls("http://localhost:5000");

// Register services
builder.Services.AddHttpClient<CalendarEventsService>();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors();

// Minimal API endpoint
app.MapGet("/events", async (int? take, string? language, string? campus, string? audience, CalendarEventsService service) =>
{
    var events = await service.GetEventsAsync(take, language, campus, audience);
    return Results.Ok(events);
});

app.Run();
