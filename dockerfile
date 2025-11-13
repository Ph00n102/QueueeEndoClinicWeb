# Build stage
FROM mcr.microsoft.com/dotnet/sdk:9.0-alpine AS build
WORKDIR /src

# Copy project file and restore
COPY ["QueueeEndoClinicWeb.csproj", "."]
RUN dotnet restore "QueueeEndoClinicWeb.csproj"

# Copy everything else and build
COPY . .
WORKDIR "/src"
RUN dotnet build "QueueeEndoClinicWeb.csproj" -c Release -o /app/build

# Publish stage
FROM build AS publish
RUN dotnet publish "QueueeEndoClinicWeb.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage with Nginx
FROM nginx:alpine AS final

# Remove default nginx static content
RUN rm -rf /usr/share/nginx/html/*

# Copy published Blazor files to nginx html directory
COPY --from=publish /app/publish/wwwroot /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]