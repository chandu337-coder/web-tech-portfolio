from selenium import webdriver

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

driver.get("http://localhost:5173/login")

driver.back()

if driver.current_url == "http://localhost:5173/":
    print("PASS: Browser back button works")
else:
    print("FAIL: Browser back button failed")

driver.quit()