| #     | What I saw                  | Where I found it                    | Cause                                                             | Fix                                             |
| ----- | --------------------------- | ----------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------- |
| 1     | synchronous function        | `function loadPhoto(breed) {`       | function wasn't declared using `async`                            | add `async`                                     |
| 2 + 3 | non-awaited statements      | `const response` and `const data`   | neither use `await`                                               | add `await` after `=`                           |
| 4     | no error notice             | `catch(error)`                      | nothing set for when it's triggered                               | add a notice                                    |
| 5     | incorrect response property | `camPhoto.src = data.url;`          | API returns the image URL under `message`, not `url`              | change to `data.message`                        |
| 6     | no HTTP error checking      | `const response = await fetch(...)` | `fetch()` doesn't automatically throw for HTTP errors such as 404 | check `response.ok` and throw an error if false |
