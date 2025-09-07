# Usre API Spesification
## Register User API

- Endpoint : POST /api/users
- Request Body : 

```.json
{
    "name": "Asep Septiadi",
    "email": "septiadi.imail@gmail.com",
    "password": "!!&21adi"
}
```
- Response Succses :
```.json
{
    "error": null,
    "message": "Activasi akun telah dikirim ke email Anda",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ]
}
```
- Response Error : 
```.json
{
    "errors": ["Email harus diisi", "Password harus diisi"],
    "message": "Process gagal",
    "data": null
}
```

## Email Activation Akun
- Endpoint : GET /api/users/:uuid
  link dikirimkan ke email untuk di klik activasinya
- Response Success : 
```.json
{
    "errors": null,
    "message": "Akun Anda telah aktif",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ]
}
```
- Response Error : 
```.json
{
    "errors": ["Activasi sudah Expired"],
    "message": "Process gagal",
    "data": null
}
```
## Login User API
- Endpoint : POST /api/users/login
- Request Body : 
```.json
{
    "email": "septiadi.imail@gmail.com",
    "password": "!!&21adi"
}
```
- Response Success : 
```.json
{
    "errors": null,
    "message": "Login berhasil",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ],
    "access_token": "xxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "refresh_token": "xxxxxxxxxxxxxxxxxxxxxxxxxxx"
}
```
- Response Error : 
```.json
{
    "errors": ["Email atau password salah"],
    "message": "Login gagal",
    "data": null
}
```
## Refresh Token
- Endpoint : POST /api/users/refresh
- Header : Authorization : Bearer <access_token>
- Request Body : 
- Response Success : 
```.json
{
    "errors": null,
    "message": "Login berhasil",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ],
    "access_token": "xxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "refresh_token": "xxxxxxxxxxxxxxxxxxxxxxxxxxx"
}
```
- Response Error : 
```.json
{
    "errors": ["Token tidak valid"],
    "message": "Refresh token gagal",
    "data": null
}
```
## Get User API
- Endpoint : GET /api/users/:id
- Header : Authorization : Bearer <access_token>
- Request Body : 
- Response Success :
```.json
{
    "error": null,
    "message": "Get user berhasil",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com",
            "password": "!!&21adi"
        }
    ]
}
```
- Response Error : 
```.json
{
    "errors": ["User tidak ditemukan"],
    "message": "Get user gagal",
    "data": null
}
```
## Update User API
- Endpoint : PUT /api/users/:id
- Header : Authorization : Bearer <access_token>
- Request Body : 
```.json
{
    "name": "Asep Septiadi",
    "email": "septiadi.imail@gmail.com",
    "password": "!!&21adi"
}
```
- Response Success :
```.json
{
    "error": null,
    "message": "Update user berhasil",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ]
}
```
- Response Error : 
```.json
{
    "errors": ["User tidak ditemukan"],
    "message": "Update user gagal",
    "data": null
}
```
## Delete User API
- Endpoint : DELETE /api/users/:id
- Header : Authorization : Bearer <access_token>
- Response Success :
```.json
{
    "error": null,
    "message": "Delete user berhasil",
    "data": [
        {
            "id": "xxxxxxxxxxxxxxxxxx",
            "name": "Asep Septiadi",
            "email": "septiadi.imail@gmail.com"
        }
    ]
}
```