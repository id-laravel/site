---
title: "Mendeteksi Ajax Request"
author: "Bayu Hendra Winata"
date: 2013-10-19
categories: [tips]
---

```php
if (Request::wantsJson())
{
    // your beautiful code here...
}

// atau

if (Request::ajax())
{
    // your beautiful code here...
}
```
