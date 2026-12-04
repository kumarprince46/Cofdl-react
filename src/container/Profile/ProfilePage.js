import React, { useState } from 'react'
import { useAuth } from 'context/AuthContext'
import { adminApi, customerApi } from 'api/endpoints'
import { Field, useFormState } from 'component/common/Field'
import PageHeader from 'component/common/PageHeader'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDateTime } from 'utils/format'

const FIELDS = {
  admin: ['firstName', 'lastName', 'phone', 'designation'],
  customer: ['name', 'phone', 'company', 'country', 'city', 'address']
}

const pick = (obj, keys) => Object.fromEntries(keys.map((k) => [k, obj?.[k] || '']))

// "My profile": edit details and change password. Works for both audiences.
const ProfilePage = ({ audience }) => {
  const auth = useAuth()
  const api = audience === 'admin' ? adminApi : customerApi
  const user = auth[audience].user
  const profile = useFormState(pick(user, FIELDS[audience]))
  const pw = useFormState({ oldPassword: '', newPassword: '', confirm: '' })
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPw, setSavingPw] = useState(false)

  const saveProfile = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    try {
      const updated = await api.updateProfile(profile.values)
      auth.updateUser(audience, updated)
      successToast('Profile updated')
    } catch (err) {
      errorToast(err)
    } finally {
      setSavingProfile(false)
    }
  }

  const changePassword = async (e) => {
    e.preventDefault()
    const { oldPassword, newPassword, confirm } = pw.values
    if (newPassword !== confirm) return errorToast('New passwords do not match')
    setSavingPw(true)
    try {
      const { token } = await api.changePassword({ oldPassword, newPassword })
      auth.setToken(audience, token) // old token is invalid now
      pw.setValues({ oldPassword: '', newPassword: '', confirm: '' })
      successToast('Password changed')
    } catch (err) {
      errorToast(err)
    } finally {
      setSavingPw(false)
    }
  }

  const v = profile.values
  const s = profile.set

  return (
    <>
      <PageHeader title="My profile" subtitle={`Signed in as ${user.email}`} />
      <div className="row g-4">
        <div className="col-lg-7">
          <form className="card panel-card" onSubmit={saveProfile}>
            <div className="card-header">Details</div>
            <div className="card-body">
              {audience === 'admin' ? (
                <div className="row">
                  <Field className="col-sm-6 mb-3" label="First name" value={v.firstName} onChange={s('firstName')} required />
                  <Field className="col-sm-6 mb-3" label="Last name" value={v.lastName} onChange={s('lastName')} required />
                  <Field className="col-sm-6 mb-3" label="Phone" value={v.phone} onChange={s('phone')} />
                  <Field className="col-sm-6 mb-3" label="Designation" value={v.designation} onChange={s('designation')} />
                </div>
              ) : (
                <div className="row">
                  <Field className="col-sm-6 mb-3" label="Name" value={v.name} onChange={s('name')} required />
                  <Field className="col-sm-6 mb-3" label="Phone" value={v.phone} onChange={s('phone')} />
                  <Field className="col-sm-6 mb-3" label="Company" value={v.company} onChange={s('company')} />
                  <Field className="col-sm-6 mb-3" label="Country" value={v.country} onChange={s('country')} />
                  <Field className="col-sm-6 mb-3" label="City" value={v.city} onChange={s('city')} />
                  <Field className="col-sm-6 mb-3" label="Address" value={v.address} onChange={s('address')} />
                </div>
              )}
              <Field label="Email" value={user.email} disabled hint="Contact support to change your email address." />
              <button className="btn btn-primary" disabled={savingProfile}>{savingProfile ? 'Saving...' : 'Save changes'}</button>
              {user.lastLoginAt && <small className="text-muted ms-3">Last login {formatDateTime(user.lastLoginAt)}</small>}
            </div>
          </form>
        </div>

        <div className="col-lg-5">
          <form className="card panel-card" onSubmit={changePassword}>
            <div className="card-header">Change password</div>
            <div className="card-body">
              <Field label="Current password" type="password" autoComplete="current-password" value={pw.values.oldPassword} onChange={pw.set('oldPassword')} required />
              <Field label="New password" type="password" autoComplete="new-password" value={pw.values.newPassword} onChange={pw.set('newPassword')} required hint="At least 8 characters, with a letter and a number." />
              <Field label="Confirm new password" type="password" autoComplete="new-password" value={pw.values.confirm} onChange={pw.set('confirm')} required />
              <button className="btn btn-primary" disabled={savingPw || !pw.values.oldPassword || !pw.values.newPassword}>{savingPw ? 'Saving...' : 'Change password'}</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default ProfilePage
