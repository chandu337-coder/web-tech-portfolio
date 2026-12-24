from selenium import webdriver

driver = webdriver.Chrome()

driver.get("http://localhost:5173/login")

if "login" in driver.current_url.lower():
    print("PASS: Login page opened")
else:
    print("FAIL: Login page not found")

driver.quit()