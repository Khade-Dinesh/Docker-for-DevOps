
FROM python:3.9 AS builder

WORKDIR /app

COPY requirements.txt /app

RUN pip install -r requirements.txt

#---------Final Stage----------

FROM python:3.9-slim

COPY --from=builder /usr/local/lib/python3.9/site-packages/ /usr/local/lib/python3.9/site-packages/

COPY . .

EXPOSE 5000

CMD ["python", "app.py","0.0.0.0:5000"]


