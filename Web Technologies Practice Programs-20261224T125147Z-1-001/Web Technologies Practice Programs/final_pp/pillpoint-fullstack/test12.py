from selenium import webdriver

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

driver.refresh()

if "localhost:5173" in driver.current_url:
    print("PASS: Page refreshed successfully")
else:
    print("FAIL: Page refresh failed")

driver.quit()