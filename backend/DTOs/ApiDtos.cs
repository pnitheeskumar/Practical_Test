using System.ComponentModel.DataAnnotations;

namespace ProductCrudApi.DTOs;

public record LoginRequest(
    [Required] string Username,
    [Required] string Password
);

public record LoginResponse(
    string Token,
    string Username,
    DateTime ExpiresAt
);

public record ProductDto(
    [Required, MaxLength(150)] string Name,
    [Required, Range(0.01, 10000000)] decimal Price,
    string? ImageUrl,
    [MaxLength(500)] string? Description
);
