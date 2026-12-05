Linkki koodiin: https://github.com/medduu/UAD/tree/database/Express%20MVC%20ja%20tietokanta%204

## Käynnistys

1. Tuo tietokanta: `mysql -u root -p < media-db.sql`
2. Luo tietokantakäyttäjä ja anna sille oikeudet tietokantaan `MediaSharingApp`
3. Kopioi `.env.example` nimellä `.env` ja täytä tunnukset
4. `npm install`
5. `npm run dev`

Palvelin käynnistyy osoitteeseen http://localhost:3000

## Projektin rakenne

```
index.js
src/
├── controllers/   media, user, like, comment
├── models/        SQL-kyselyt (mysql2)
├── routes/        express.Router jokaiselle resurssille
└── utils/         database.js (connection pool), errors.js
uploads/           ladatut tiedostot (sisältöä ei versionhallintaan)
```


## Mitä sain tehtyä

Jatkoin aiempaa API:a ja muutin sen Expressillä toimivaksi MVC-rakenteeksi. Jokaiselle resurssille (media, users, likes, comments) on oma router, controller ja model. Mock-data on korvattu MediaSharingApp-tietokannalla, jota käsitellään mysql2-kirjastolla ja prepared statement kyselyillä (SQL-injektioiden esto). Tietokannan tunnukset ovat `.env`-tiedostossa, joka ei mene versionhallintaan.

## Ongelmat
 
Alussa vaikeinta oli ymmärtää, miten MVC-rakenne toimii ja miten tiedostot liittyvät toisiinsa (router, controller ja model). Aluksi kansiot olivat väärissä paikoissa, jolloin tuontipolut eivät löytäneet tiedostoja ja palvelin kaatui virheeseen "Cannot find module". 
Lisäksi DELETE-pyynnöt eivät onnistuneet suoraan viiteavainten takia, joten poisto piti tehdä transaktiona: ensin riippuvat rivit (tykkäykset, kommentit ja arvostelut) ja sitten itse kohde.

## Kuvakaappaukset
![GET all media](images/get_media.png)
![GET media by id](images/get_media_by_id.png)
![POST media upload](images/post_media.png)
![PUT media](images/put_media.png)
![DELETE media](images/delete_media.png)
![GET users](images/get_users.png)
![POST user](images/post_user.png)
![PUT user](images/put_user.png)
![DELETE user](images/delete_user.png)
![GET likes](images/get_likes.png)
![POST like](images/post_like.png)
![GET comments](images/get_comments.png)
![POST comment](images/post_comment.png)