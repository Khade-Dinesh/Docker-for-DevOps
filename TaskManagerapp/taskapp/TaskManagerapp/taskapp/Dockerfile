FROM python:3.12 AS builder

WORKDIR /app

COPY requirements.txt .

RUN pip install --prefix=/install -r requirements.txt 

COPY . .
# ------ stage two -----

FROM python:3.14.7-alpine3.24

WORKDIR /app

COPY --from=builder /install /usr/local

COPY --from=builder /app .

EXPOSE 5000

CMD ["python" , "app.py"]
