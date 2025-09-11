using CalendarEventsApi.Models;

namespace CalendarEventsApi.Services
{
    public class CalendarEventsService
    {
        private readonly HttpClient _httpClient;

        public CalendarEventsService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<IEnumerable<CalendarEvent>> GetEventsAsync(
            int? take = 5,
            string? language = "all",
            string? campus = null,
            string? audience = null)
        {
            var query = new List<string>
            {
                $"take={take}",
                $"language={language}"
            };

            if (!string.IsNullOrEmpty(campus)) query.Add($"campus={campus}");
            if (!string.IsNullOrEmpty(audience)) query.Add($"audience={audience}");

            var url = $"https://bi.no/api/calendar-events?{string.Join("&", query)}";

            return await _httpClient.GetFromJsonAsync<IEnumerable<CalendarEvent>>(url)
                   ?? Enumerable.Empty<CalendarEvent>();
        }
    }
}
