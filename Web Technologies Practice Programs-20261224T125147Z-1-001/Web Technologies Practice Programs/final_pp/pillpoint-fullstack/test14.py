from selenium import webdriver

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

driver.get("http://localhost:5173/login")

driver.back()
driver.forward()

if "login" in driver.current_url.lower():
    print("PASS: Browser forward button works")
else:
    print("FAIL: Browser forward button failed")

driver.quit()